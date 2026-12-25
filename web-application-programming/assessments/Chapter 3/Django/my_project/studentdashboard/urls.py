from django.urls import path
from django.contrib.auth import views as auth_views # later for the login
from . import views

app_name = "studentdashboard"

urlpatterns = [
    path('', views.home_page, name = "home"),
    
    # The dashboard URL (referenced in your view's redirect)
    path('login/', auth_views.LoginView.as_view(template_name='login.html'), name='login'),
    path('dashboard/', views.student_dashboard, name='student_dashboard'),
    path('student/add/', views.add_student, name='add_student'),
]