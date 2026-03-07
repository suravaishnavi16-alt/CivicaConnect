import os
from sentence_transformers import SentenceTransformer, util
from PyPDF2 import PdfReader

# Load multilingual embedding model
MODEL = SentenceTransformer("sentence-transformers/paraphrase-multilingual-mpnet-base-v2")

# Path to your documents
DOC_FOLDER = os.path.join(os.path.dirname(__file__), "docs")

# Store embeddings in memory (for production, use FAISS or Milvus)
DOCS = []
DOC_EMBEDDINGS = []

def load_documents():
    DOCS.clear()
    DOC_EMBEDDINGS.clear()
    for filename in os.listdir(DOC_FOLDER):
        if filename.endswith(".pdf") or filename.endswith(".txt"):
            path = os.path.join(DOC_FOLDER, filename)
            text = ""
            if filename.endswith(".pdf"):
                reader = PdfReader(path)
                for page in reader.pages:
                    text += page.extract_text() + "\n"
            else:
                with open(path, encoding="utf-8") as f:
                    text = f.read()
            DOCS.append(text)
            DOC_EMBEDDINGS.append(MODEL.encode(text, convert_to_tensor=True))

def retrieve_documents(query, top_k=3):
    query_emb = MODEL.encode(query, convert_to_tensor=True)
    scores = util.cos_sim(query_emb, DOC_EMBEDDINGS)[0]
    top_results = scores.topk(top_k)
    retrieved = [DOCS[idx] for idx in top_results[1]]
    return retrieved