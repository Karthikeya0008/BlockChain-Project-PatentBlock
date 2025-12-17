import requests
from collections import Counter

# URL of your backend endpoint
url = "http://localhost:5000/ideas"

try:
    response = requests.get(url)
    data = response.json()

    # ✅ The actual list of ideas is under "ideas"
    ideas = data.get("ideas", [])

    if not isinstance(ideas, list):
        print("❌ Unexpected format for 'ideas' key.")
    elif not ideas:
        print("⚠️ No ideas found.")
    else:
        print(f"✅ Total number of ideas: {len(ideas)}")

        # Extract and analyze idea names
        names = [idea.get("ideaName") for idea in ideas if "ideaName" in idea]
        unique_names = set(names)

        print(f"🧠 Unique ideas: {len(unique_names)}")
        print("📋 Idea Names:")
        for name in unique_names:
            print(f"   - {name}")

        # Find duplicates
        duplicates = [item for item, count in Counter(names).items() if count > 1]
        if duplicates:
            print("\n⚠️ Duplicate ideas found:")
            for dup in duplicates:
                print(f"   - {dup}")
        else:
            print("\n✅ No duplicate ideas found.")

        # Display other details (optional)
        print("\n🔍 Sample idea details:")
        for idea in ideas[:3]:  # show first 3
            print(f" - {idea.get('ideaName')}: {idea.get('novelty')} ({idea.get('timestamp')})")

except Exception as e:
    print(f"❌ Error fetching or analyzing data: {e}")
