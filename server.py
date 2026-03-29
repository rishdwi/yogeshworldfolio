import json
import os
from datetime import datetime
from fastapi import FastAPI, Request, HTTPException
from fastapi.responses import JSONResponse, FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel

app = FastAPI()

# Data path
DATA_FILE = "data/messages.json"

# Ensure data directory exists
if not os.path.exists("data"):
    os.makedirs("data")
if not os.path.exists(DATA_FILE):
    with open(DATA_FILE, "w") as f:
        json.dump([], f)

class ContactMessage(BaseModel):
    name: str
    email: str
    message: str

@app.post("/api/contact")
async def save_contact(contact: ContactMessage):
    try:
        # Read existing messages
        with open(DATA_FILE, "r") as f:
            messages = json.load(f)
            
        # Add new message with timestamp
        new_message = contact.dict()
        new_message["timestamp"] = datetime.now().isoformat()
        messages.append(new_message)
        
        # Save back to file
        with open(DATA_FILE, "w") as f:
            json.dump(messages, f, indent=4)
            
        return {"status": "success", "message": "Your message was saved to our database!"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/messages")
async def get_messages():
    # Only for testing/showcase
    try:
        with open(DATA_FILE, "r") as f:
            return json.load(f)
    except:
        return []

@app.get("/inbox")
async def read_inbox():
    return FileResponse("inbox.html")

# Serve static files from the current directory
app.mount("/js", StaticFiles(directory="js"), name="js")
app.mount("/assets", StaticFiles(directory="assets"), name="assets")

@app.get("/")
async def read_index():
    return FileResponse("index.html")

@app.get("/{file_path:path}")
async def serve_file(file_path: str):
    if os.path.exists(file_path):
        return FileResponse(file_path)
    return JSONResponse(status_code=404, content={"message": "Not found"})

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
