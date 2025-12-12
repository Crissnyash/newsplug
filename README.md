# NewsPlug Video Feed Plugin

A TikTok/Threads-style video feed plugin for Blogger.

## Setup
1. Upload all files to GitHub or your server.
2. Include CSS & JS in Blogger:
<link rel="stylesheet" href="plugin.css">
<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
<script src="config.js"></script>
<script src="plugin.js"></script>
<script src="comments.js"></script>
<script src="feed.js"></script>

3. Add container:
<div id="news-plugin-container"></div>

4. Initialize:
<script>
VideoFeedPlugin.init({
  container: "#news-plugin-container",
  supabaseUrl: NewsConfig.supabaseUrl,
  supabaseKey: NewsConfig.supabaseKey
});
</script>

## Supabase Tables
- posts → id, title, snippet, videoUrl, author, date
- comments → id, post_id, user_id, content
