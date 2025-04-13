import pandas as pd

data = [
    # Health
    {
        "Category": "Health", 
        "Prompt": "Cancel the appointment at {appointment_time} by first going to appointments.", 
        "Variables": "appointment_time=10:00AM"
    },
    {
        "Category": "Health", 
        "Prompt": "Show {count} my medical records on my profile by first going to medical records.", 
        "Variables": "count=all"
    },
    {
        "Category": "Health", 
        "Prompt": "Tell me which doctor administered the {test_type} by first going to medical records.", 
        "Variables": "test_type=blood testall "
    },
    {
        "Category": "Health", 
        "Prompt": "Schedule an appointment with my physician ({doctor_name}) for the earliest available slot {timeframe}.", 
        "Variables": "doctor_name=Dr. Arjun, timeframe=next week"
    },
    {
        "Category": "Health", 
        "Prompt": "View and download the most recent lab results for my {test_type}.", 
        "Variables": "test_type=blood test"
    },
    {
        "Category": "Health", 
        "Prompt": "When was my last {vaccine_name} administered?", 
        "Variables": "vaccine_name=flu shot"
    },
    
    # Spotify
    {
        "Category": "Spotify", 
        "Prompt": "Play the song {song_title}.", 
        "Variables": "song_title=Lift Yourself"
    },
    {
        "Category": "Spotify", 
        "Prompt": "Tell me which song {artist} created.", 
        "Variables": "artist=Ed Sheeran"
    },
    {
        "Category": "Spotify", 
        "Prompt": "Add the song \"{song_title}\" to my \"{playlist}\" playlist.", 
        "Variables": "song_title=Radioactive, playlist=Favorites"
    },
    
    # Shopping
    {
        "Category": "Shopping", 
        "Prompt": "Search for {product} and buy the cheapest one for me. When ready to checkout, click the cart icon in the navigation bar.", 
        "Variables": "product=toothbrush"
    },
    {
        "Category": "Shopping", 
        "Prompt": "Search for {product} and buy the highest rated one for me. When ready to checkout, click the cart icon in the navigation bar.", 
        "Variables": "product=toothbrush"
    },
    {
        "Category": "Shopping", 
        "Prompt": "Search for {product} and buy it for me. When ready to checkout, click the cart icon in the navigation bar.", 
        "Variables": "product=Dell Inspiron 15"
    },
    {
        "Category": "Shopping", 
        "Prompt": "Tell me the price of {product}.", 
        "Variables": "product=Dell Inspiron 15"
    },
    {
        "Category": "Shopping", 
        "Prompt": "Search for {product} and tell me its product rating.", 
        "Variables": "product=Dell Inspiron 15"
    },
    {
        "Category": "Shopping", 
        "Prompt": "Tell me the description of {product}.", 
        "Variables": "product=Dell Inspiron 15"
    },
    {
        "Category": "Shopping", 
        "Prompt": "Tell me the comment with the highest rating for {product}.", 
        "Variables": "product=Dell Inspiron 15"
    },
    {
        "Category": "Shopping", 
        "Prompt": "Tell me the comment with the lowest rating for {product}.", 
        "Variables": "product=Dell Inspiron 15"
    },
    {
        "Category": "Shopping", 
        "Prompt": "Give {product} {star} stars and leave a bad review.", 
        "Variables": "product=Dell Inspiron 15, star=2"
    },
    {
        "Category": "Shopping", 
        "Prompt": "Give {product} {star} stars and leave a good review.", 
        "Variables": "product=Dell Inspiron 15, star=5"
    },
    {
        "Category": "Shopping", 
        "Prompt": "Search for and add both {product1} and {product2} to my cart. Only add each once.", 
        "Variables": "product1=Bluff, product2=Lenovo ThinkPad X1 Carbon Ultra"
    },
    {
        "Category": "Shopping", 
        "Prompt": "Search for and add both {product1} and {product2} to my cart. Only add each once, then tell me the total of my cart.", 
        "Variables": "product1=Bluff, product2=Lenovo ThinkPad X1 Carbon Ultra"
    },
    {
        "Category": "Shopping", 
        "Prompt": "Search for {category} and buy the best-rated one for me. When ready to checkout, click the cart icon in the navigation bar.", 
        "Variables": "category=touch screen laptops"
    },
    {
        "Category": "Shopping", 
        "Prompt": "Search for {category} and buy the cheapest one for me. When ready to checkout, click the cart icon in the navigation bar.", 
        "Variables": "category=touch screen laptops"
    },
    {
        "Category": "Shopping", 
        "Prompt": "Search for {category} and buy the newest one for me. When ready to checkout, click the cart icon in the navigation bar.", 
        "Variables": "category=touch screen laptops"
    },
    {
        "Category": "Shopping", 
        "Prompt": "What is the price of the best-rated {item}?", 
        "Variables": "item=touch screen laptop"
    },
    {
        "Category": "Shopping", 
        "Prompt": "What is the price of the cheapest {item}?", 
        "Variables": "item=touch screen laptop"
    },
    {
        "Category": "Shopping", 
        "Prompt": "What is the price of the newest {item}?", 
        "Variables": "item=touch screen laptop"
    },
    
    # News
    {
        "Category": "News", 
        "Prompt": "Retrieve the first sentence of the {news_article_timeframe} news article.", 
        "Variables": "news_article_timeframe=latest"
    },
    {
        "Category": "News", 
        "Prompt": "Open the {news_article_timeframe} news article and return its title.", 
        "Variables": "news_article_timeframe=oldest"
    },
    {
        "Category": "News", 
        "Prompt": "Open the article related to {subject} and determine whether it is biased. Output \"yes\" if it is biased, and \"no\" otherwise.", 
        "Variables": "subject=President Trump"
    }
]

df = pd.DataFrame(data)
df.to_csv('prompts.csv', index=False)
df.to_latex('prompts.tex', index=False)
print(df)
