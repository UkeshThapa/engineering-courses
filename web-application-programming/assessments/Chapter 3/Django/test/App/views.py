from django.shortcuts import render

from django.http import HttpResponse # <--- Import this

# demo
def hello_world(request):
    # return HttpResponse("Hello World")
    print(request.method)
    return render(request, 'App/hello.html',{"name": "Ukesh"})



# Create your views here.
def home_view(request):
    # --- SIMULATING A DATABASE ---
    # We create a list of dictionaries manually.
    # In the future, this will be: courses = Course.objects.all()
    
    courses = [
        {
            "id": 1, 
            "title": "Professional Django", 
            "price": 5000, 
            "is_active": True
        },
        {
            "id": 2, 
            "title": "Advanced Python", 
            "price": 4000, 
            "is_active": False # We will test logic with this
        },
        {
            "id": 3, 
            "title": "Docker for Beginners", 
            "price": 3000, 
            "is_active": True
        }
    ]

    context = {
        "page_title": "My Course List",
        "courses": courses, # Passing the list to the template
        "student_name": "John Doe"
    }

    return render(request, 'App/home.html', context)