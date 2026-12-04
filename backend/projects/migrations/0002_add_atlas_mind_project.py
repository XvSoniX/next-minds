from django.db import migrations


def add_atlas_mind_project(apps, schema_editor):
    Project = apps.get_model("projects", "Project")
    Project.objects.get_or_create(
        slug="atlas-mind",
        defaults={
            "title_fa": "اطلس‌مایند (سامانه ارزیابی و مشاوره هوشمند)",
            "title_en": "Atlas Mind (Assessment & Consulting Platform)",
            "description_fa": "پلتفرم یکپارچه ارزیابی سازمانی، آزمون‌ها، شبیه‌سازی و خدمات مشاوره تخصصی.",
            "description_en": "Integrated enterprise assessment, evaluation, simulation, and consulting platform.",
            "project_type": "webapp",
            "endpoint_url": "https://atlas.nextminds.ir",
            "tags": "AtlasMind,Assessment,Consulting,Enterprise",
            "is_active": True,
            "is_featured": True,
            "order": 4,
        },
    )


def remove_atlas_mind_project(apps, schema_editor):
    Project = apps.get_model("projects", "Project")
    Project.objects.filter(slug="atlas-mind").delete()


class Migration(migrations.Migration):

    dependencies = [
        ("projects", "0001_initial"),
    ]

    operations = [
        migrations.RunPython(add_atlas_mind_project, remove_atlas_mind_project),
    ]
