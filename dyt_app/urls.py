from django.urls import path
from . import views

urlpatterns = [
    path("", views.home, name="accueil"),
    path("accueil/", views.home, name="accueil"),
    path("details/", views.details, name="details"),
    path("catalogue/", views.catalogue, name="catalogue"),
    path("contact/", views.contact, name="contact"),
    path("shopping/", views.shopping, name="shopping"),
    path("aboutus/", views.aboutus, name="aboutus"),
    path("transit/", views.transit, name="transit"),
    path("administrator/", views.administrator, name="administrator")
]
