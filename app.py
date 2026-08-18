from flask import Flask,render_template,request,jsonify
app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/register",methods=["POST"])
def register():
    data=request.get_json()
    name=data.get("name")
    age=data.get("age")
    course=data.get("course")
    print("Name:",name)
    print("Age:",age)
    print("Course",course)
    return jsonify ({
        "message":f"Student{name} registered successfully!"
    } )

if __name__=="__main__":
    app.run(debug=True)