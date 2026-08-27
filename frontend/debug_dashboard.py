import asyncio
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        context = await browser.new_context()
        page = await context.new_page()
        
        print("Navigating to login...")
        await page.goto("http://localhost:5173/login", wait_until="networkidle")
        
        print("Logging in...")
        await page.fill('input[type="email"]', 'admin@aeroverse.com')
        await page.fill('input[type="password"]', 'admin123')
        await page.click('button[type="submit"]')
        
        print("Waiting for navigation to dashboard...")
        await page.wait_for_url("http://localhost:5173/dashboard", wait_until="networkidle")
        
        body = await page.evaluate("document.body.innerHTML")
        print(f"BODY LENGTH: {len(body)}")
        
        with open("dashboard_dom.html", "w", encoding="utf-8") as f:
            f.write(body)
        print("Wrote DOM to dashboard_dom.html")
            
        await browser.close()

asyncio.run(main())
