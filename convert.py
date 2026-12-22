import markdown
import sys

with open(sys.argv[1], 'r', encoding='utf-8') as f:
    text = f.read()

html = markdown.markdown(text, extensions=['tables', 'fenced_code'])

full_html = f"""
<!DOCTYPE html>
<html>
<head>
<style>
body {{ font-family: Arial, sans-serif; padding: 40px; line-height: 1.6; color: #333; }}
h1, h2, h3 {{ color: #2c3e50; margin-top: 1.5em; }}
h1 {{ text-align: center; border-bottom: 2px solid #2c3e50; padding-bottom: 10px; }}
table {{ border-collapse: collapse; width: 100%; margin-bottom: 20px; }}
th, td {{ border: 1px solid #ddd; padding: 12px; text-align: left; }}
th {{ background-color: #f5f5f5; font-weight: bold; color: #1a4f8c; }}
code {{ background-color: #f4f4f4; padding: 2px 4px; border-radius: 4px; font-family: Consolas, monospace; font-size: 0.95em; }}
pre {{ background-color: #f8f9fa; padding: 15px; border-radius: 4px; overflow-x: auto; border: 1px solid #e9ecef; }}
.goal-box {{ background-color: #e6f2ff; padding: 15px; border: 1px solid #b3d9ff; border-radius: 6px; margin-bottom: 25px; }}
</style>
</head>
<body>
{html}
</body>
</html>
"""

with open(sys.argv[2], 'w', encoding='utf-8') as f:
    f.write(full_html)
