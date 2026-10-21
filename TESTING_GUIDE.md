# 🧪 AI Chatbot Testing Guide

## Quick Test Checklist

### ✅ Visual Tests (In Browser)

1. **Chat Button Visibility**
   - [ ] Orange/yellow floating button visible in bottom-right corner
   - [ ] Green pulse indicator showing it's active
   - [ ] Hover effect (scales up slightly)

2. **Opening the Chat**
   - [ ] Click the chat button
   - [ ] Chat window appears with smooth animation
   - [ ] Window is properly sized and positioned
   - [ ] Header shows "Harshitha's AI Assistant"

3. **Initial Message**
   - [ ] Welcome message appears automatically
   - [ ] 5 suggested questions are visible
   - [ ] Suggested questions are clickable

4. **Mobile Responsiveness**
   - [ ] Resize browser window
   - [ ] Chat adapts to smaller screens
   - [ ] Chat button remains accessible
   - [ ] Text remains readable

---

## 💬 Conversation Tests

### Test 1: Technical Skills
**Type:** "What are your technical skills?"

**Expected Response:**
- Lists AI & ML skills
- Lists Data Science skills
- Lists Full Stack skills
- Lists Blockchain skills
- Lists Programming Languages
- Mentions Google Gemini Ambassador role
- Mentions hackathon wins
- Asks follow-up question

**✅ Pass Criteria:**
- Response appears within 2 seconds
- All skill categories covered
- Professional formatting
- No errors in console

---

### Test 2: Projects
**Type:** "Tell me about your projects"

**Expected Response:**
- Lists all 4 projects (Farm 2 Market, VILTRUM, PrivaKYC, SealIt)
- Shows tech stack for each
- Includes GitHub link
- Highlights Farm 2 Market as winner
- Asks follow-up question

**✅ Pass Criteria:**
- All projects mentioned
- GitHub link is correct
- Formatting is clear
- Emojis display properly

---

### Test 3: Hackathon Wins
**Type:** "What hackathons have you won?"

**Expected Response:**
- First Place - Buzi Buzz-26
- First Place - PulseX Phase-3
- Semi-Finalist - RIFT '26
- Dates and locations for each
- Brief descriptions
- Emphasizes achievements

**✅ Pass Criteria:**
- All 3 achievements listed
- Dates are correct (2026)
- Winner status clear
- Professional tone

---

### Test 4: AI Experience
**Type:** "Tell me about your AI experience"

**Expected Response:**
- Google Gemini Ambassador role
- AI expertise list
- Practical experience
- Workshop/mentoring activities
- PulseX win mentioned

**✅ Pass Criteria:**
- Role prominently featured
- Comprehensive AI skills
- Real-world applications
- Community involvement shown

---

### Test 5: Blockchain
**Type:** "What's your blockchain experience?"

**Expected Response:**
- Blockchain skills listed
- 3 blockchain projects
- Algorand emphasis
- Security-first approach

**✅ Pass Criteria:**
- All blockchain projects mentioned
- Algorand featured
- Technical depth shown

---

### Test 6: Soft Skills
**Type:** "What are her soft skills?"

**Expected Response:**
- Leadership examples
- Communication abilities
- Problem-solving evidence
- Collaboration experience
- Multiple soft skills covered

**✅ Pass Criteria:**
- 6+ soft skills mentioned
- Each backed by examples
- Professional qualities clear

---

### Test 7: Availability
**Type:** "Are you available for opportunities?"

**Expected Response:**
- Clear "OPEN TO OPPORTUNITIES"
- Position types interested in
- Work preferences
- Contact information
- Why hire section
- Call to action

**✅ Pass Criteria:**
- Availability clearly stated
- Contact info complete
- Encourages next steps

---

### Test 8: Contact
**Type:** "How can I contact her?"

**Expected Response:**
- Email address
- Phone number
- LinkedIn URL
- GitHub URL
- Encouraging message

**✅ Pass Criteria:**
- All contact methods listed
- Information is accurate
- URLs are clickable
- Professional closing

---

### Test 9: General Question
**Type:** "Tell me about Harshitha"

**Expected Response:**
- Overview of role
- Key highlights
- Stats (2 wins, 10+ projects)
- Expertise areas
- List of question topics
- Engaging prompt for follow-up

**✅ Pass Criteria:**
- Comprehensive overview
- Key achievements highlighted
- Suggests next questions
- Friendly tone

---

## 🎨 UI/UX Tests

### Chat Window Tests
1. **Scrolling**
   - [ ] Messages scroll smoothly
   - [ ] Auto-scrolls to latest message
   - [ ] Scroll bar appears when needed

2. **Input Field**
   - [ ] Can type messages
   - [ ] Placeholder text visible
   - [ ] Enter key sends message
   - [ ] Send button clickable
   - [ ] Input clears after sending

3. **Loading State**
   - [ ] Three dots animation while "thinking"
   - [ ] Loading indicator visible
   - [ ] Input disabled during loading

4. **Message Display**
   - [ ] User messages on right (orange background)
   - [ ] AI messages on left (gray background)
   - [ ] Timestamps visible
   - [ ] Avatar icons show
   - [ ] Text wraps properly
   - [ ] Emojis render correctly

5. **Suggested Questions**
   - [ ] Only show on first load
   - [ ] Clicking fills input field
   - [ ] Focus moves to input
   - [ ] Can edit before sending

6. **Close Button**
   - [ ] X button in top-right works
   - [ ] Chat window closes smoothly
   - [ ] Can reopen and continue conversation

---

## 📱 Device Tests

### Desktop (1920x1080)
- [ ] Chat button visible
- [ ] Chat window properly sized (384px width)
- [ ] All text readable
- [ ] Animations smooth

### Tablet (768x1024)
- [ ] Chat button accessible
- [ ] Chat window adapts
- [ ] Touch interactions work
- [ ] No horizontal scroll

### Mobile (375x667)
- [ ] Chat button not overlapping content
- [ ] Chat window full-width with margins
- [ ] Keyboard doesn't break layout
- [ ] Easy to type and send

---

## 🐛 Error Handling Tests

### Test API Failure
1. Stop the development server temporarily
2. Try to send a message
3. **Expected:** Error message appears with contact information
4. **Check:** "I apologize, but I'm having trouble..."
5. Restart server and verify it works again

---

## 🚀 Performance Tests

### Load Time
- [ ] Chat button appears immediately
- [ ] Opening chat is instant (<300ms)
- [ ] Messages send/receive instantly
- [ ] No lag when typing

### Memory
- [ ] No memory leaks during long conversations
- [ ] Chat history maintained correctly
- [ ] Can close and reopen without issues

---

## ✅ Final Checklist Before Deployment

### Visual
- [ ] No console errors
- [ ] No layout issues
- [ ] Colors match theme
- [ ] Animations smooth
- [ ] Icons display correctly

### Functional
- [ ] All 9 conversation types work
- [ ] Suggested questions work
- [ ] Can have multi-turn conversations
- [ ] Error handling works
- [ ] Mobile works perfectly

### Content
- [ ] All information accurate
- [ ] Contact details correct
- [ ] GitHub links work
- [ ] No typos
- [ ] Professional tone throughout

### Performance
- [ ] Fast responses (<1 second)
- [ ] No lag or stuttering
- [ ] Works on slow connections
- [ ] Works on all modern browsers

---

## 🎯 Quick Test Script

Open browser console and run:

```javascript
// Test 1: Open chat
document.querySelector('[aria-label="Open chat"]').click();

// Test 2: Send message (after a moment)
const input = document.querySelector('input[placeholder*="Ask about"]');
input.value = "What are your technical skills?";
input.dispatchEvent(new Event('change', { bubbles: true }));
document.querySelector('button[disabled=false]').click();
```

---

## 📊 Success Metrics

After testing, the chatbot should:
- ✅ Respond to 100% of the test questions correctly
- ✅ Display properly on all screen sizes
- ✅ Have zero console errors
- ✅ Provide accurate, professional information
- ✅ Be engaging and recruiter-friendly
- ✅ Load and perform smoothly

---

## 🎉 You're Ready!

Once all tests pass, your AI chatbot is ready to impress recruiters!

**Next Steps:**
1. Complete all tests above
2. Fix any issues found
3. Deploy to Vercel
4. Test on live site
5. Share with recruiters!

**Good luck! 🚀**
