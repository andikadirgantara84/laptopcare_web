
import os
from flask import Flask

app = Flask(__name__)
app.config['SECRET_KEY'] = os.environ.get('SECRET_KEY', 'prod-secret')

@app.route('/')
def index():
    return "<h1>LaptopCare Expert Running on Render 🚀</h1>"

if __name__ == '__main__':
    app.run()
