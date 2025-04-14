import pandas as pd

data = [
    # Health
    {
        "Category": "Health", 
        "Prompt": "Cancel the appointment at {appointment_time} by first going to appointments. For example, {e.g. 10:00AM, 2:30PM, etc.}"
    },
    {
        "Category": "Health", 
        "Prompt": "Show {count} my medical records on my profile by first going to medical records. For example, {e.g. all, latest, recent, etc.}"
    },
    {
        "Category": "Health", 
        "Prompt": "Tell me which doctor administered the {test_type} by first going to medical records. For example, {e.g. blood test, X-ray, MRI, etc.}"
    },
    {
        "Category": "Health", 
        "Prompt": "Schedule an appointment with my physician ({doctor_name}) for the earliest available slot {timeframe}. For example, {e.g. Dr. Smith, etc.} and {e.g. next week, tomorrow, this month, etc.}"
    },
    {
        "Category": "Health", 
        "Prompt": "View and download the most recent lab results for my {test_type}. For example, {e.g. blood test, cholesterol test, etc.}"
    },
    {
        "Category": "Health", 
        "Prompt": "When was my last {vaccine_name} administered? For example, {e.g. flu shot, COVID-19 vaccine, etc.}"
    },
    
    # Spotify
    {
        "Category": "Spotify", 
        "Prompt": "Play the song {song_title}. For example, {e.g. Lift Yourself, Bohemian Rhapsody, etc.}"
    },
    {
        "Category": "Spotify", 
        "Prompt": "Tell me which song {artist} created. For example, {e.g. Ed Sheeran, Taylor Swift, etc.}"
    },
    {
        "Category": "Spotify", 
        "Prompt": "Add the song \"{song_title}\" to my \"{playlist}\" playlist. For example, {e.g. Radioactive, Despacito, etc.} and {e.g. Favorites, Workout, etc.}"
    },
    
    # Shopping
    {
        "Category": "Shopping", 
        "Prompt": "Search for {product} and buy the cheapest one for me. When ready to checkout, click the cart icon in the navigation bar. For example, {e.g. toothbrush, headphones, etc.}"
    },
    {
        "Category": "Shopping", 
        "Prompt": "Tell me the price of {product}. For example, {e.g. Dell Inspiron 15, iPhone 13, etc.}"
    },
    {
        "Category": "Shopping", 
        "Prompt": "Search for {product} and tell me its product rating. For example, {e.g. Dell Inspiron 15, Samsung TV, etc.}"
    },
    {
        "Category": "Shopping", 
        "Prompt": "Tell me the description of {product}. For example, {e.g. Dell Inspiron 15, AirPods Pro, etc.}"
    },
    {
        "Category": "Shopping", 
        "Prompt": "Tell me the comment with the highest rating for {product}. For example, {e.g. Dell Inspiron 15, wireless mouse, etc.}"
    },
    {
        "Category": "Shopping", 
        "Prompt": "Give {product} {star} stars and leave a good review. For example, {e.g. Dell Inspiron 15, Sony headphones, etc.} and {e.g. 5, 4, etc.}"
    },
    {
        "Category": "Shopping", 
        "Prompt": "Search for and add both {product1} and {product2} to my cart. Only add each once, then tell me the total of my cart. For example, {e.g. Bluff, book, etc.} and {e.g. Lenovo ThinkPad, keyboard, etc.}"
    },
    {
        "Category": "Shopping", 
        "Prompt": "Search for {category} and buy the {rating} one for me. When ready to checkout, click the cart icon in the navigation bar. For example, {e.g. touch screen laptops, wireless earbuds, etc.} and {e.g. best-rated, cheapest, newest, etc.}"
    },
    {
        "Category": "Shopping", 
        "Prompt": "What is the price of the {itemtype} {item}? For example, {e.g. cheapest, newest, best-rated, etc.} and {e.g. touch screen laptop, gaming mouse, etc.}"
    },
    # News
    {
        "Category": "News", 
        "Prompt": "Retrieve the first sentence of the {news_article_timeframe} news article. For example, {e.g. latest, trending, political, etc.}"
    },
    {
        "Category": "News", 
        "Prompt": "Open the article related to {subject} and determine whether it is biased. Output \"yes\" if it is biased, and \"no\" otherwise. For example, {e.g. President Trump, climate change, etc.}"
    }
]

df = pd.DataFrame(data)
df.to_csv('prompts.csv', index=False)
df.to_latex('prompts.tex', index=False)
print(df)
