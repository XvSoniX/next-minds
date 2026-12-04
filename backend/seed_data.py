import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from team.models import TeamMember
from projects.models import Project, ProjectType
from core.models import SiteConfig

# Seed SiteConfig (only if not existing)
if not SiteConfig.objects.exists():
    SiteConfig.objects.create(
        pk=1,
        name_fa='نکست‌مایندز',
        name_en='NextMinds',
        corporate_name_fa='تکاپوگران سپهر مانا',
        corporate_name_en='Takapoo Garan Sepehr Mana',
        registration_number='676183',
        phone='+989912772691',
        phone_display_fa='۰۹۹۱ ۲۷۷ ۲۶۹۱',
        phone_display_en='0991 277 2691',
        contact_email='Info@nextMinds.ir',
        telegram_url='https://t.me/tgsepma',
        site_url='https://nextminds.ir',
    )
    print('SiteConfig seeded.')
else:
    print('SiteConfig already exists. Skipping.')

# Seed Team Members
team_data = [
    {
        'name_fa': 'امیرمحمد یوسفی',
        'name_en': 'Amir Mohammad Yousefi',
        'role_fa': 'مدیرعامل و عضو هیئت مدیره',
        'role_en': 'Chief Executive Officer & Board Member',
        'bio_fa': 'با پیشینه در مدیریت و مهندسی نرم‌افزار، راهبری شرکت را بر عهده دارد.',
        'bio_en': 'With a background in management and software engineering, leads the company.',
        'education_fa': 'کارشناسی ارشد مدیریت، دانشگاه صنعتی مالک اشتر\nکارشناسی مهندسی نرم‌افزار',
        'education_en': 'M.Sc. Management, Malek Ashtar University\nB.Sc. Software Engineering',
        'initials': 'AY',
        'slug': 'amir-mohammad-yousefi',
        'order': 1,
    },
    {
        'name_fa': 'لیلا شریعتی',
        'name_en': 'Leila Shariati',
        'role_fa': 'رئیس هیئت مدیره',
        'role_en': 'Chair of the Board',
        'bio_fa': 'ترکیب دانش مدیریتی و مهندسی نرم‌افزار را در راهبری هیئت مدیره به کار می‌برد.',
        'bio_en': 'Combines management and software engineering expertise in board leadership.',
        'education_fa': 'کارشناسی ارشد مدیریت، دانشگاه صنعتی مالک اشتر\nکارشناسی مهندسی نرم‌افزار',
        'education_en': 'M.Sc. Management, Malek Ashtar University\nB.Sc. Software Engineering',
        'initials': 'LS',
        'slug': 'leila-shariati',
        'order': 2,
    },
    {
        'name_fa': 'حمید فدائی',
        'name_en': 'Hamid Fadaei',
        'role_fa': 'عضو تیم فنی',
        'role_en': 'Technical Team Member',
        'bio_fa': 'عضو تیم تکاپوگران سپهر مانا در همکاری و اهداف مشترک سازمانی.',
        'bio_en': 'Team member contributing to collaboration and shared organizational goals.',
        'education_fa': '',
        'education_en': '',
        'initials': 'HF',
        'slug': 'hamid-fadaei',
        'order': 3,
    },
    {
        'title_fa': 'اطلس‌مایند (سامانه ارزیابی و مشاوره هوشمند)',
        'title_en': 'Atlas Mind (Assessment & Consulting Platform)',
        'description_fa': 'پلتفرم یکپارچه ارزیابی سازمانی، آزمون‌ها، شبیه‌سازی و خدمات مشاوره تخصصی.',
        'description_en': 'Integrated enterprise assessment, evaluation, simulation, and consulting platform.',
        'slug': 'atlas-mind',
        'project_type': ProjectType.WEB_APP,
        'endpoint_url': 'https://atlas.nextminds.ir',
        'tags': 'AtlasMind,Assessment,Consulting,Enterprise',
        'is_featured': True,
        'order': 4,
    },
]

if TeamMember.objects.count() == 0:
    for d in team_data:
        obj = TeamMember.objects.create(**d)
        print(f'  [Created] {obj.name_en}')
else:
    print('Team members already exist in database. Skipping seed to preserve admin edits.')

# Seed Projects
projects_data = [
    {
        'title_fa': 'داشبوردهای هوش تجاری و Power BI',
        'title_en': 'Business Intelligence & Power BI Dashboards',
        'description_fa': 'نمایش تعاملی سنجه‌های مالی، لجستیک و پایش شاخص‌های کلیدی عملکرد سازمان‌ها.',
        'description_en': 'Interactive visualization of financial, logistical, and organizational KPI metrics.',
        'slug': 'powerbi-dashboards',
        'project_type': ProjectType.DASHBOARD,
        'endpoint_url': '/fa/dashboards',
        'tags': 'Power BI,Analytics,KPI,Dashboard',
        'is_featured': True,
        'order': 1,
    },
    {
        'title_fa': 'رویداد و پلتفرم هکاتون',
        'title_en': 'Hackathon Challenge Platform',
        'description_fa': 'سامانه برگزاری چالش‌های نوآوری، ارزیابی تیم‌ها و حل مسائل فناوری محور.',
        'description_en': 'Platform for competitive innovation challenges, team evaluations, and tech problem-solving.',
        'slug': 'hackathon-platform',
        'project_type': ProjectType.EVENT,
        'endpoint_url': '/fa/hackathon',
        'tags': 'Hackathon,Innovation,Challenge',
        'is_featured': True,
        'order': 2,
    },
    {
        'title_fa': 'دیدبان هوشمند (سامانه مانیتورینگ)',
        'title_en': 'Didban Automated Monitoring Engine',
        'description_fa': 'موتور تحلیل و پایش وضعیت خودکار زیرساخت و جریان‌های داده.',
        'description_en': 'Automated monitoring engine for infrastructure health and data feed consistency.',
        'slug': 'didban-monitoring',
        'project_type': ProjectType.TOOL,
        'endpoint_url': '/fa/projects',
        'tags': 'Monitoring,Automation,Internal',
        'is_featured': True,
        'order': 3,
    },
    {
        'title_fa': 'اطلس‌مایند (سامانه ارزیابی و مشاوره هوشمند)',
        'title_en': 'Atlas Mind (Assessment & Consulting Platform)',
        'description_fa': 'پلتفرم یکپارچه ارزیابی سازمانی، آزمون‌ها، شبیه‌سازی و خدمات مشاوره تخصصی.',
        'description_en': 'Integrated enterprise assessment, evaluation, simulation, and consulting platform.',
        'slug': 'atlas-mind',
        'project_type': ProjectType.WEB_APP,
        'endpoint_url': 'https://atlas.nextminds.ir',
        'tags': 'AtlasMind,Assessment,Consulting,Enterprise',
        'is_featured': True,
        'order': 4,
    },
]

if Project.objects.count() == 0:
    for d in projects_data:
        obj = Project.objects.create(**d)
        print(f'  [Created] {obj.title_en}')
else:
    print('Projects already exist in database. Skipping seed to preserve admin edits.')

print('\nAll seed data loaded successfully.')
