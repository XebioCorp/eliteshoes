import requests
from bs4 import BeautifulSoup

url = "https://zghmy.x.yupoo.com/albums/176741409?uid=1"
headers = {
    "User-Agent": "Mozilla/5.0",
    "Referer": "https://zghmy.x.yupoo.com/"
}
res = requests.get(url, headers=headers)
soup = BeautifulSoup(res.text, 'html.parser')
images = soup.select('.showalbum__children img')
if not images:
    images = soup.select('img')
for img in images:
    src = img.get('data-src') or img.get('src')
    if src and 'photo.yupoo.com' in src:
        print(src)
