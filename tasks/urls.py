from django.urls import path, include
from rest_framework.documentation import include_docs_urls
from rest_framework import routers
from tasks import views

router = routers.DefaultRouter()
router.register(r'tasks', views.TaskView, 'tasks')

urlpatterns = [
    #CRUD
    path("api/v1/", include(router.urls)),
    #documentación
    path('docs/', include_docs_urls(title="Tasks API"))
]