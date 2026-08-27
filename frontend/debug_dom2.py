import asyncio
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        # Create a new context
        context = await browser.new_context()
        page = await context.new_page()
        
        # Navigate to set sessionStorage
        await page.goto("http://localhost:5173", wait_until="commit")
        await page.evaluate("sessionStorage.setItem('hasSeenIntro', 'true')")
        
        # Reload to apply
        await page.reload(wait_until="networkidle")
        
        body = await page.evaluate("document.body.innerHTML")
        print(f"BODY LENGTH: {len(body)}")
        
        print("BODY CONTENT:")
        print(body[:3000])
        
        await browser.close()

asyncio.run(main())
