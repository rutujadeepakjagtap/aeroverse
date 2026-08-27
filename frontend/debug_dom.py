import asyncio
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page()
        
        print("Navigating to http://localhost:5173")
        await page.goto("http://localhost:5173", wait_until="networkidle")
        
        # Get the body innerHTML
        body = await page.evaluate("document.body.innerHTML")
        print(f"BODY LENGTH: {len(body)}")
        
        # Check for errors
        logs = []
        page.on("console", lambda msg: logs.append(msg.text))
        
        # Print the first 2000 chars of the DOM to see what rendered
        print("BODY CONTENT:")
        print(body[:2000])
        
        # Print any console logs
        print("CONSOLE LOGS:")
        for log in logs:
            print(log)
            
        await browser.close()

asyncio.run(main())
