import json
import random
from datetime import datetime, timedelta
import os

NUM_CAMPAIGNS = 5
NUM_DAYS = 7
HOURS_PER_DAY = 24

def generate_mock_data():
    data = []
    end_date = datetime.now().date()
    start_date = end_date - timedelta(days=NUM_DAYS - 1)
    
    ad_id_counter = 1
    
    for campaign_id in range(1, NUM_CAMPAIGNS + 1):
        current_date = start_date
        
        for day in range(NUM_DAYS):
            for hour in range(HOURS_PER_DAY):
                impressions = random.randint(100, 10000)
                clicks = random.randint(0, int(impressions * 0.1))
                leads = random.randint(0, int(clicks * 0.3))
                cost = round(random.uniform(10, 500), 2)
                
                record = {
                    "ad_id": ad_id_counter,
                    "campaign_id": campaign_id,
                    "impressions": impressions,
                    "clicks": clicks,
                    "leads": leads,
                    "cost": cost,
                    "date": current_date.isoformat(),
                    "hour": hour
                }
                
                data.append(record)
                ad_id_counter += 1
            
            current_date += timedelta(days=1)
    
    return data

def main():
    data = generate_mock_data()
    
    script_dir = os.path.dirname(os.path.abspath(__file__))
    output_path = os.path.join(script_dir, "..", "src", "data", "mock-data.json")
    output_path = os.path.normpath(output_path)
    
    with open(output_path, "w") as f:
        json.dump(data, f, indent=2)
    
    print(f"Generated {len(data)} records")
    print(f"Saved to {output_path}")

if __name__ == "__main__":
    main()

