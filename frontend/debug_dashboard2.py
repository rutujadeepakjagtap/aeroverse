import asyncio
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        context = await browser.new_context()
        page = await context.new_page()
        
        logs = []
        page.on("console", lambda msg: logs.append(msg.text))
        page.on("pageerror", lambda err: logs.append(f"PAGE ERROR: {err}"))
        
        print("Navigating to login...")
        await page.goto("http://localhost:5173/login", wait_until="networkidle")
        
        print("Logging in...")
        await page.fill('input[type="email"]', 'admin@aeroverse.com')
        await page.fill('input[type="password"]', 'admin123')
        await page.click('button[type="submit"]')
        
        print("Waiting for navigation to dashboard...")
        await page.wait_for_url("http://localhost:5173/dashboard", wait_until="networkidle")
        
        print("CONSOLE LOGS:")
        for log in logs:
            print(log)
            
        await browser.close()

asyncio.run(main())
