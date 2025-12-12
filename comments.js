// Comment module
async function postComment(postId, text){
  if(!text) return alert("Empty comment!");
  const user=supabase.auth.user();
  if(!user) return alert("Login required!");
  await supabase.from('comments').insert([{ post_id: postId, user_id: user.id, content: text }]);
  alert("Comment posted!");
}
