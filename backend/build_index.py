# backend/build_index.py
from api.rag_utils import read_docs, build_vector_store

if __name__ == "__main__":
    texts = read_docs("docs")
    build_vector_store(texts)
    print("✅ Vector store built successfully!")