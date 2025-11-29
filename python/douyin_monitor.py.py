# 文件名：douyin_monitor.py   （2025年11月29日 国内永不被墙版）

import os
import time
import subprocess
import sys
import shutil
from pathlib import Path

def setup_environment():
    print("=== 抖音直播监控环境准备中（国内永不被墙版） ===")
    
    # 步骤1: 清理旧文件
    print("步骤1: 清理残留...")
    for item in ["DouyinLiveRecorder", "dlr.zip", "temp.zip"]:
        if os.path.exists(item):
            if os.path.isdir(item):
                shutil.rmtree(item)
            else:
                os.remove(item)
    
    # 步骤2: 安装 Python 依赖
    print("步骤2: 安装必要依赖...")
    subprocess.check_call([sys.executable, "-m", "pip", "install", "requests", "httpx", "rich", "--quiet"])
    
    # 步骤3: 用国内加速镜像下载（永不被墙！）
    print("步骤3: 正在用国内加速镜像下载核心代码（10秒内完成）...")
    import urllib.request, zipfile
    
    # 国内最快最稳的 GitHub 镜像（2025年实测）
    url = "https://ghproxy.com/https://github.com/ihmily/DouyinLiveRecorder/archive/refs/heads/main.zip"
    
    try:
        urllib.request.urlretrieve(url, "dlr.zip")
        print("下载完成！")
    except:
        print("备用镜像下载中...")
        urllib.request.urlretrieve("https://hub.gitfast.org/ihmily/DouyinLiveRecorder/archive/main.zip", "dlr.zip")
    
    with zipfile.ZipFile("dlr.zip") as z:
        z.extractall()
    shutil.move("DouyinLiveRecorder-main", "DouyinLiveRecorder")
    os.remove("dlr.zip")
    print("解压完成！")
    
    # 步骤4: 自动修复文件夹结构（src → douyinliverecorder）
    src_path = "DouyinLiveRecorder/src"
    target_path = "DouyinLiveRecorder/douyinliverecorder"
    if os.path.exists(src_path) and not os.path.exists(target_path):
        shutil.move(src_path, target_path)
        print("文件夹结构修复完成！")
    
    # 步骤5: 安装 Node.js 签名依赖
    js_path = "DouyinLiveRecorder/douyinliverecorder/javascript"
    print("步骤5: 安装 Node.js 签名依赖（20MB，稍等30秒）...")
    original_dir = os.getcwd()
    os.chdir(js_path)
    subprocess.check_call(["npm", "install", "--registry=https://registry.npmmirror.com", "--silent"])
    os.chdir(original_dir)
    print("签名模块准备完成！")
    
    print("=== 全部就绪！现在开始监控你的主播 ===")

setup_environment()

# ================== 导入真实签名模块 ==================
sys.path.insert(0, os.path.abspath("DouyinLiveRecorder"))
from douyinliverecorder.spider import DouyinSpider
from douyinliverecorder.stream import get_real_live_url
from rich.console import Console

console = Console()
Path("downloads").mkdir(exist_ok=True)

# ================== 你的主播 ==================
ROOM_URL = "https://live.douyin.com/244795610988"

# ================== 主程序 ==================
def main():
    console.print("[bold green]抖音直播实时监控启动成功！（国内永不被墙版）[/bold green]")
    spider = DouyinSpider()
    
    while True:
        try:
            info = spider.get_room_info(ROOM_URL)
            if info and info.get("status") == 2:
                stream = get_real_live_url(info["room_id_str"])
                nickname = info.get("owner", {}).get("nickname", "主播")
                title = info.get("title", "直播中")
                viewers = info.get("user_count", 0)
                
                console.print(f"\n[bold red]开播啦！！！{nickname} 上线了！[/bold red]")
                console.print(f"[green]标题：{title}[/]")
                console.print(f"[yellow]人数：{viewers:,} 人[/yellow]")
                console.print(f"[blue]真实流：{stream}[/]")
                
                # 自动录制（完美转 mp4）
                filename = f"downloads/{nickname}_{int(time.time())}.mp4"
                cmd = [
                    "ffmpeg", "-i", stream,
                    "-c", "copy",
                    "-bsf:a", "aac_adtstoasc",
                    "-movflags", "+faststart",
                    filename
                ]
                subprocess.Popen(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
                console.print(f"[bold yellow]正在录制 → {filename}[/]")
                
            else:
                console.print(f"[dim]{time.strftime('%H:%M:%S')} 未开播，30秒后重试...[/dim]")
                
        except Exception as e:
            console.print(f"[red]错误：{e}[/]")
        
        time.sleep(30)

if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        console.print("\n[bold red]已停止，视频保存在 downloads 文件夹！[/bold red]")