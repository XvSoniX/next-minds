from django.db import migrations


def update_contact_info(apps, schema_editor):
    SiteConfig = apps.get_model("core", "SiteConfig")
    SiteConfig.objects.update(
        phone="+989912772691",
        phone_display_fa="۰۹۹۱ ۲۷۷ ۲۶۹۱",
        phone_display_en="0991 277 2691",
        contact_email="Info@nextMinds.ir",
    )


class Migration(migrations.Migration):
    dependencies = [("core", "0001_initial")]

    operations = [migrations.RunPython(update_contact_info, migrations.RunPython.noop)]
