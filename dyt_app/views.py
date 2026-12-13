from django.shortcuts import render


# Create your views here.
def home(request):
    return render(request, 'home.html')

def details(request):
    return render(request, 'details.html')

def catalogue(request):
    return render(request, 'catalogue.html')

def contact(request):
    return render(request, 'contact.html')

def shopping(request):
    return render(request, 'shopping.html')

def aboutus(request):
    return render(request, 'aboutus.html')

def transit(request):
    return render(request, 'transit.html')

def administrator(request):
    return render(request, 'administrator.html')