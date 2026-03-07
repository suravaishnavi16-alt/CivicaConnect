from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
import os
import requests
from dotenv import load_dotenv
from pathlib import Path
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_community.embeddings import SentenceTransformerEmbeddings
from langchain_community.vectorstores import FAISS
from langchain_core.documents import Document

load_dotenv()  # Load GROQ_API_KEY from .env

GROQ_API_KEY = os.getenv("GROQ_API_KEY")
GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions"

# Global vectorstore to avoid rebuilding on every request
global_vectorstore = None

def get_vectorstore():
    global global_vectorstore
    if global_vectorstore is not None:
        return global_vectorstore
        
    base_dir = Path(__file__).resolve().parent.parent
    faiss_index_path = base_dir / "faiss_index"
    embeddings = SentenceTransformerEmbeddings(model_name="all-MiniLM-L6-v2")

    if faiss_index_path.exists():
        print("Loading FAISS index from disk (Instant)...")
        global_vectorstore = FAISS.load_local(str(faiss_index_path), embeddings, allow_dangerous_deserialization=True)
        return global_vectorstore

    print("Building FAISS index for the first time...")
    base_dir = Path(__file__).resolve().parent.parent
    docs_dir = base_dir / "documents"
    
    docs = []
    if docs_dir.exists():
        for filename in os.listdir(docs_dir):
            if filename.endswith(".txt"):
                file_path = os.path.join(docs_dir, filename)
                try:
                    with open(file_path, "r", encoding="utf-8") as f:
                        text = f.read()
                        docs.append(Document(page_content=text, metadata={"source": filename}))
                except Exception as e:
                    print(f"Error reading {filename}: {e}")
                    
    if not docs:
        print("No documents found for RAG context.")
        return None
        
    text_splitter = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=100)
    split_docs = text_splitter.split_documents(docs)
    
    global_vectorstore = FAISS.from_documents(split_docs, embeddings)
    global_vectorstore.save_local(str(faiss_index_path))
    print("FAISS index built and saved to disk safely.")
    return global_vectorstore


class QueryAPI(APIView):
    def post(self, request):
        question = request.data.get("question")
        if not question:
            # Maybe the frontend sent it as "query"
            question = request.data.get("query")
        
        if not question:
            return Response(
                {"error": "Question is required"},
                status=status.HTTP_400_BAD_REQUEST
            )

        import re
        from langdetect import detect
        from langdetect.lang_detect_exception import LangDetectException

        # --- Language Detection (Auto-detect for ANY language) ---
        try:
            lang_code = detect(question)
            
            # Map common 2-letter codes to standard regional tags for TTS.
            # If not mapped, browsers typically still read basic `fr`, `de`, `es` codes just fine.
            bcp_map = {
                "hi": "hi-IN", "ta": "ta-IN", "te": "te-IN", "kn": "kn-IN",
                "ml": "ml-IN", "mr": "mr-IN", "gu": "gu-IN", "pa": "pa-IN",
                "bn": "bn-IN", "ur": "ur-PK", "en": "en-US", "es": "es-ES",
                "fr": "fr-FR", "de": "de-DE", "ja": "ja-JP", "ko": "ko-KR", "zh-cn": "zh-CN"
            }
            final_lang_code = bcp_map.get(lang_code, lang_code)
            
        except LangDetectException:
            final_lang_code = "en-US"
            lang_code = "en"

        # --- RAG Retrieval ---
        vs = get_vectorstore()
        context = ""
        if vs:
            docs = vs.similarity_search(question, k=3)
            context = "\n\n".join([doc.page_content for doc in docs])

        system_prompt = (
            "You are a highly capable multilingual government assistant. "
            "Use the provided context to answer the user's question accurately. "
            "IMPORTANT: Provide a detailed, comprehensive, and essay-type answer. Explain concepts thoroughly using structured paragraphs. "
            f"If you don't know the answer, say so simply. Answer entirely in the language matching ISO code: {lang_code}.\n\n"
            f"Context:\n{context}"
        )

        # --- Call Groq LLaMA for Answer Generation ---
        try:
            headers = {
                "Authorization": f"Bearer {GROQ_API_KEY}",
                "Content-Type": "application/json"
            }

            payload = {
                "model": "llama-3.1-8b-instant",
                "messages": [
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": question}
                ],
                "temperature": 0.2,
                "max_tokens": 4000
            }

            response = requests.post(GROQ_API_URL, json=payload, headers=headers)
            response.raise_for_status()
            llm_answer = response.json()["choices"][0]["message"]["content"]

        except Exception as e:
            llm_answer = f"Error generating answer: {str(e)}"

        # --- Structured Response ---
        answer_payload = {
            "lang_code": final_lang_code,
            "answer": llm_answer
        }

        return Response(answer_payload)
