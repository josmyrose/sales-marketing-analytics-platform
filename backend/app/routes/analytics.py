from fastapi import APIRouter, Header, HTTPException
from app.database import database_status

router = APIRouter(prefix="/analytics", tags=["analytics"])


def require_demo_auth(authorization: str | None):
    if authorization != "Bearer demo-portfolio-token":
        raise HTTPException(status_code=401, detail="Invalid demo token")


@router.get("/revenue")
def get_revenue():
    return {
        "total_revenue": 1240000,
        "conversion_rate": 5.8,
        "roas": 4.2,
        "forecast_revenue": 1490000,
    }


@router.get("/dashboard")
def get_dashboard(authorization: str | None = Header(default=None)):
    require_demo_auth(authorization)

    return {
        "kpis": [
            {
                "label": "Net revenue",
                "value": 1240000,
                "change": "+18.4% vs last quarter",
                "format": "currency",
                "icon": "revenue",
            },
            {
                "label": "Conversion rate",
                "value": 5.8,
                "change": "+0.7 pts from paid search",
                "format": "percent",
                "icon": "target",
            },
            {
                "label": "Pipeline ROAS",
                "value": 4.2,
                "change": "+1.1x blended efficiency",
                "format": "multiplier",
                "icon": "sparkles",
            },
            {
                "label": "Active accounts",
                "value": 438,
                "change": "+36 enterprise accounts",
                "format": "number",
                "icon": "users",
            },
        ],
        "revenueTrend": [
            {"month": "Jan", "revenue": 720000, "pipeline": 310000, "forecast": None},
            {"month": "Feb", "revenue": 810000, "pipeline": 340000, "forecast": None},
            {"month": "Mar", "revenue": 895000, "pipeline": 410000, "forecast": None},
            {"month": "Apr", "revenue": 960000, "pipeline": 455000, "forecast": None},
            {"month": "May", "revenue": 1080000, "pipeline": 520000, "forecast": 1095000},
            {"month": "Jun", "revenue": 1240000, "pipeline": 610000, "forecast": 1260000},
            {"month": "Jul", "revenue": None, "pipeline": 680000, "forecast": 1365000},
            {"month": "Aug", "revenue": None, "pipeline": 735000, "forecast": 1490000},
        ],
        "channels": [
            {"name": "Search", "revenue": 420000},
            {"name": "LinkedIn", "revenue": 285000},
            {"name": "Partner", "revenue": 238000},
            {"name": "Email", "revenue": 169000},
        ],
        "funnel": [
            {"stage": "Visit", "users": 48000},
            {"stage": "Lead", "users": 18600},
            {"stage": "SQL", "users": 7200},
            {"stage": "Trial", "users": 3100},
            {"stage": "Won", "users": 1240},
        ],
        "segments": [
            {"name": "Enterprise", "value": 46},
            {"name": "Mid-market", "value": 32},
            {"name": "SMB", "value": 15},
            {"name": "Partner", "value": 7},
        ],
        "accounts": [
            {"name": "Northstar Cloud", "stage": "Procurement", "health": "High intent", "forecast": 186000},
            {"name": "Atlas Retail", "stage": "Expansion", "health": "Healthy", "forecast": 142000},
            {"name": "Finora Bank", "stage": "Pilot", "health": "Watch", "forecast": 98000},
            {"name": "Helio Foods", "stage": "Renewal", "health": "Healthy", "forecast": 76000},
        ],
        "insights": [
            {
                "title": "Shift budget into Search and Partner",
                "detail": "Those channels produce 53% of revenue with lower acquisition cost than paid social.",
            },
            {
                "title": "Pipeline risk is concentrated in pilots",
                "detail": "Three late-stage pilots need executive touchpoints this week to preserve the August forecast.",
            },
            {
                "title": "Enterprise expansion is compounding",
                "detail": "Account expansion revenue is tracking 22% above plan with strong health scores.",
            },
        ],
        "platform": [
            {"label": "FastAPI", "detail": "Protected analytics routes", "status": "online"},
            {"label": "PostgreSQL", "detail": "SQLAlchemy revenue warehouse", "status": "ready"},
            {"label": "TanStack Query", "detail": "Cached API fetching", "status": "active"},
            {"label": "Forecasting", "detail": "Scikit-learn service layer", "status": "active"},
        ],
        "database": database_status(),
    }


@router.post("/auth/demo-login")
def demo_login():
    return {
        "access_token": "demo-portfolio-token",
        "token_type": "bearer",
        "user": {"name": "Maria Chen", "role": "Revenue Operations Lead"},
    }
