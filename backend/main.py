from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr, Field
from html import escape
import os
import requests

RESEND_API_KEY = os.getenv('RESEND_API_KEY')
TO_EMAIL = os.getenv('TO_EMAIL', 'you@example.com')
FROM_EMAIL = os.getenv('FROM_EMAIL', 'portfolio@yourdomain.com')

app = FastAPI()

# Explicit allowlist — the previous `allow_origins=['*']` + credentials combo is
# rejected by browsers and unsafe. PROD_ORIGIN was read twice; second slot is
# now its own var. Defaults cover local dev + both production hosts.
origins = [
    os.getenv('FRONTEND_ORIGIN', 'http://localhost:5173'),
    os.getenv('PROD_ORIGIN', 'https://aadeeacting.vercel.app'),
    os.getenv('PROD_ORIGIN_2', 'https://aadeec.com'),
    os.getenv('PROD_ORIGIN_ALT', 'https://www.aadeec.com')
]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=False,  # the contact form sends no cookies/auth
    allow_methods=['POST'],
    allow_headers=['Content-Type'],
)

class Contact(BaseModel):
    name: str = Field(max_length=200)
    email: EmailStr
    message: str = Field(max_length=5000)
    subject: str | None = Field(default=None, max_length=200)
    category: str | None = Field(default=None, max_length=50)

@app.post('/api/contact')
async def contact(c: Contact):
    # all visitor input is escaped before it lands in an HTML email
    name, email, message = escape(c.name), escape(c.email), escape(c.message).replace('\n', '<br/>')
    category = escape(c.category) if c.category else None
    subject = c.subject.strip() if c.subject and c.subject.strip() else 'New message from the site'
    html = f"""
      <h2>New portfolio message</h2>
      <p><b>Name:</b> {name}</p>
      <p><b>Email:</b> {email}</p>
      {f'<p><b>Inquiry:</b> {category}</p>' if category else ''}
      <p><b>Message:</b><br/>{message}</p>
    """
    r = requests.post(
        'https://api.resend.com/emails',
        headers={'Authorization': f'Bearer {RESEND_API_KEY}', 'Content-Type': 'application/json'},
        json={
            'from': FROM_EMAIL,
            'to': [TO_EMAIL],
            'subject': subject[:200],
            'html': html
        }
    )
    r.raise_for_status()
    return {'ok': True}
