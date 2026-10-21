# 🚀 Quick Start - Test Your AI Chatbot Now!

## 1️⃣ Check Development Server

Your dev server should be running at: **http://localhost:5173**

If not running, start it:
```bash
npm run dev
```

---

## 2️⃣ Open in Browser

1. Open: http://localhost:5173
2. Look for the **floating chat button** in the **bottom-right corner**
3. It should be **orange/yellow** with a **green pulse indicator**

---

## 3️⃣ Test the Chatbot

### Step 1: Open Chat
- Click the floating button
- Chat window should appear with smooth animation
- You should see: "👋 Hi! I'm Harshitha's AI assistant..."

### Step 2: Try Suggested Questions
Click on any suggested question button:
- "What are your technical skills?"
- "Tell me about your hackathon wins"
- "What projects have you worked on?"

### Step 3: Type Your Own Questions
Try these:
1. **"What are your technical skills?"**
2. **"Tell me about your AI experience"**
3. **"Are you available for opportunities?"**
4. **"What hackathons have you won?"**

### Step 4: Check Contact Info
Type: **"How can I contact you?"**
- Should show email, phone, LinkedIn, GitHub

---

## 4️⃣ What You Should See

### Chat Window Should Have:
- ✅ Header: "Harshitha's AI Assistant"
- ✅ Welcome message from AI
- ✅ 5 suggested question buttons
- ✅ Message input field at bottom
- ✅ Send button (arrow icon)
- ✅ Close button (X) in top-right

### When You Ask a Question:
- ✅ Your message appears on the RIGHT (orange background)
- ✅ Three dots animation (loading)
- ✅ AI response appears on the LEFT (gray background)
- ✅ Response includes comprehensive information
- ✅ Timestamps on all messages
- ✅ Auto-scrolls to latest message

---

## 5️⃣ Test on Mobile

### Desktop Browser Method:
1. Press **F12** (open DevTools)
2. Press **Ctrl + Shift + M** (toggle device toolbar)
3. Select "iPhone 12 Pro" or "Galaxy S20"
4. Test the chat on mobile view

### Should Work:
- ✅ Chat button visible and accessible
- ✅ Chat window adapts to screen size
- ✅ Can type and send messages
- ✅ All text readable
- ✅ No horizontal scroll

---

## 6️⃣ Quick Test Conversations

Copy and paste these into the chat:

### Test 1 - Skills
```
What are your technical skills?
```
**Expected:** Lists AI, Data Science, Full Stack, Blockchain skills

### Test 2 - Projects
```
Tell me about your projects
```
**Expected:** Lists all 4 projects with GitHub links

### Test 3 - Availability
```
Are you available for hire?
```
**Expected:** Says "OPEN TO OPPORTUNITIES" with contact info

### Test 4 - AI Experience
```
What's your AI experience?
```
**Expected:** Mentions Google Gemini Ambassador, AI skills, PulseX win

### Test 5 - Hackathons
```
What hackathons have you won?
```
**Expected:** Lists Buzi Buzz-26, PulseX, RIFT '26

---

## 7️⃣ Check Console (No Errors)

1. Press **F12** to open DevTools
2. Click **Console** tab
3. Should see **NO RED ERRORS**
4. Only info/log messages are okay

---

## 8️⃣ Build Test (Production Ready)

Test if it builds for production:
```bash
npm run build
```

Should see:
- ✅ TypeScript compilation success
- ✅ Vite build success
- ✅ Files created in `dist` folder
- ✅ No errors or warnings

---

## 🎯 Success Checklist

After testing, you should have:
- [x] Chat button visible and working
- [x] Chat opens smoothly
- [x] Welcome message displays
- [x] Suggested questions work
- [x] Can type and send messages
- [x] AI responds accurately to all test questions
- [x] Responses are comprehensive and professional
- [x] Contact information is correct
- [x] Works on mobile view
- [x] No console errors
- [x] Production build succeeds

---

## 🚀 Ready to Deploy?

Once all tests pass:

1. **Push to GitHub:**
```bash
git add .
git commit -m "Add AI chatbot assistant for recruiters"
git push origin main
```

2. **Deploy to Vercel:**
- Go to [vercel.com](https://vercel.com)
- Sign in with GitHub
- Import your repository
- Click "Deploy"

3. **Test on Live Site:**
- Open your live URL
- Test the chatbot again
- Share with recruiters!

---

## 🐛 Troubleshooting

### Chat Button Not Visible?
- Check browser console for errors
- Refresh the page (Ctrl + F5)
- Check if dev server is running

### AI Not Responding?
- Check Network tab in DevTools
- Verify `/api/chat` endpoint is working
- Check if build was successful

### Chat Window Looks Broken?
- Clear browser cache
- Restart dev server
- Check Tailwind CSS is loading

### Mobile View Issues?
- Test in actual device if possible
- Check responsive CSS
- Verify no layout overflow

---

## 📞 Need Help?

If something doesn't work:
1. Check the browser console for errors
2. Review `TESTING_GUIDE.md` for detailed tests
3. Check `CHATBOT_DEMO.md` for expected responses
4. Rebuild: `npm run build`
5. Restart dev server: `npm run dev`

---

## 🎉 You're Ready!

Your AI chatbot is **live** and **ready to impress recruiters**!

### What Makes Your Portfolio Special:
✨ **Professional** - Clean, modern design
🤖 **Interactive** - AI assistant for engagement
💼 **Comprehensive** - All your skills and achievements
🚀 **Innovative** - Shows technical skills in action
📱 **Responsive** - Works on any device
⚡ **Fast** - Instant responses
🎯 **Effective** - Helps recruiters find what they need

**Go test it now! Open http://localhost:5173 and click the chat button! 🎊**
