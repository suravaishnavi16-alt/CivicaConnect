
# import os
# import pickle

# from langchain_text_splitters import CharacterTextSplitter
# from langchain.vectorstores import FAISS
# from langchain.schema import Document

# # Import your Grok wrapper
# from grok import Grok  # your wrapper for llama-3.1-8b-instant

# # Folder for all your docs
# DOCS_DIR = "docs"
# INDEX_PATH = "faiss_index_grok.pkl"

# # Initialize Grok once
# grok = Grok(model="llama-3.1-8b-instant")

# def read_docs(folder_path):
#     """Read all txt files from folder and return as list of strings."""
#     texts = []
#     for filename in os.listdir(folder_path):
#         if filename.endswith(".txt"):
#             with open(os.path.join(folder_path, filename), "r", encoding="utf-8") as f:
#                 texts.append(f.read())
#     return texts

# def get_grok_embeddings(texts):
#     """
#     Generate embeddings for a list of texts using Grok.
#     Here we assume your wrapper has a method `get_embedding(text)`.
#     """
#     embeddings = []
#     for t in texts:
#         emb = grok.get_embedding(t)  # replace with your method
#         embeddings.append(emb)
#     return embeddings

# def build_vector_store(texts):
#     """
#     Build FAISS vector store from docs using Grok embeddings.
#     """
#     # Split texts into chunks
#     splitter = CharacterTextSplitter(chunk_size=500, chunk_overlap=50)
#     chunks = splitter.split_text("\n".join(texts))

#     # Wrap chunks into LangChain Documents
#     docs = [Document(page_content=c) for c in chunks]

#     # Generate embeddings using Grok
#     embeddings = get_grok_embeddings([d.page_content for d in docs])

#     # Build FAISS vector store
#     vector_store = FAISS.from_texts([d.page_content for d in docs], embeddings)  # embeddings array same length as docs

#     # Save the vector store
#     with open(INDEX_PATH, "wb") as f:
#         pickle.dump(vector_store, f)

#     print("✅ Grok-based vector store built and saved.")

# def load_vector_store():
#     """Load previously saved FAISS vector store."""
#     with open(INDEX_PATH, "rb") as f:
#         return pickle.load(f)
import os
from langchain.embeddings import OpenAIEmbeddings
from langchain.vectorstores import FAISS
from langchain.text_splitter import CharacterTextSplitter
from langchain.chat_models import ChatOpenAI
from langchain.chains import RetrievalQA
from dotenv import load_dotenv

load_dotenv()

OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")  # Your key

# Step 1: Load and split txt docs
def load_documents(folder_path="backend/documents"):
    docs = []
    for file_name in os.listdir(folder_path):
        if file_name.endswith(".txt"):
            with open(os.path.join(folder_path, file_name), "r", encoding="utf-8") as f:
                content = f.read()
                docs.append(content)
    return docs

# Step 2: Create embeddings & FAISS index
def create_vectorstore(docs):
    splitter = CharacterTextSplitter(chunk_size=1000, chunk_overlap=100)
    texts = []
    for doc in docs:
        texts.extend(splitter.split_text(doc))
    embeddings = OpenAIEmbeddings(openai_api_key=OPENAI_API_KEY)
    vectorstore = FAISS.from_texts(texts, embeddings)
    return vectorstore

# Step 3: Setup RAG chain
def create_rag_chain(vectorstore):
    llm = ChatOpenAI(model_name="llama-3.1-8b-instant", temperature=0.2, openai_api_key=OPENAI_API_KEY)
    retriever = vectorstore.as_retriever()
    qa = RetrievalQA.from_chain_type(llm=llm, retriever=retriever)
    return qa