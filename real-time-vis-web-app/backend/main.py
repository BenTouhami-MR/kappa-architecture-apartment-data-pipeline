from fastapi import FastAPI
from routes import base_router
from fastapi.middleware.cors import CORSMiddleware
from helpers import get_setting


app_settings =get_setting()

app =FastAPI()

origins = [
    app_settings.frontend_origin  
]

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows requests from specified origins
    allow_credentials=True,
    allow_methods=["*"],  # Allows all HTTP methods
    allow_headers=["*"],  # Allows all headers
)

app.include_router(base_router)

