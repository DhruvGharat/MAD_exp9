from PIL import Image, ImageDraw, ImageFont
import os

# Create images directory if it doesn't exist
if not os.path.exists('images'):
    os.makedirs('images')

# Function to create a dummy image
def create_dummy_image(filename, size, text, bg_color=(40, 170, 96), text_color=(255, 255, 255)):
    width, height = size
    
    # Create image
    img = Image.new('RGB', (width, height), bg_color)
    draw = ImageDraw.Draw(img)
    
    # Add text
    try:
        # Try to use a system font
        font = ImageFont.truetype("arial.ttf", 36)
    except:
        # Fallback to default font
        font = ImageFont.load_default()
    
    # Calculate text position
    text_bbox = draw.textbbox((0, 0), text, font=font)
    text_width = text_bbox[2] - text_bbox[0]
    text_height = text_bbox[3] - text_bbox[1]
    
    x = (width - text_width) // 2
    y = (height - text_height) // 2
    
    draw.text((x, y), text, fill=text_color, font=font)
    
    # Save image
    img.save(f'images/{filename}')

# Create profile image
create_dummy_image('profile.jpg', (400, 400), 'Dhruv Gharat')

# Create project images
create_dummy_image('kisan-seva.png', (600, 400), 'Kisan Seva')
create_dummy_image('ngo-donation.png', (600, 400), 'NGO Donation')
create_dummy_image('health-monitor.png', (600, 400), 'Health Monitor')
