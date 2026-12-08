export const roles = {
  tutor: { label:'Tutor', path:'/tutor/dashboard', tone:'violet', nav:['Dashboard','My Profile','Verification Status','Student Requests','My Students','Demo Class Requests','My Schedule','Attendance Management','Homework Management','Weekly Tests','Student Performance','Earnings & Payments','Incentives & Rewards','Reviews & Feedback','Holidays & Availability','Notifications','Settings'] },
  parent: { label:'Parent', path:'/parent/dashboard', tone:'teal', nav:['Dashboard','My Children','Find Nearby Tutors','Tutor Comparison','My Bookings','Demo Classes','My Tutors','Attendance Tracking','Homework Tracking','Weekly Test Results','Academic Progress','Fees & Payments','Reviews & Feedback','Notifications','Support & Complaints','Settings'] },
  student: { label:'Student', path:'/student/dashboard', tone:'blue', nav:['My Dashboard','My Timetable','My Subjects','My Tutor','Class Schedule','Homework','Study Materials','Weekly Tests','My Results','Attendance','Learning Progress','Notifications','My Profile'] },
  admin: { label:'Admin', path:'/admin/dashboard', tone:'navy', nav:['Dashboard','Tutor Management','Parent Management','Student Management','Tutor Verification','Booking Management','Demo Class Management','Subject Management','Class Management','Location & Area Management','Fee Management','Attendance Overview','Academic Performance','Payment Management','Tutor Incentives','Holiday Management','Advertisement Management','Reviews & Feedback','Complaints & Reports','Notifications','Analytics & Reports','Platform Settings'] },
}

export const seed = {
  tutors:[{id:1,name:'Aarav Sharma',subjects:['Mathematics','Physics'],classes:'8–12',rating:4.9,fee:450,area:'Koramangala',verified:true,students:8}],
  children:[{id:1,name:'Ananya Sharma',class:'Grade 9',board:'CBSE',subjects:['Mathematics','Physics','Chemistry']}],
  bookings:[{id:1,tutor:'Aarav Sharma',student:'Ananya Sharma',subject:'Mathematics',date:'Today, 4:30 PM',status:'Confirmed'}],
  attendance:[{id:1,student:'Ananya Sharma',subject:'Mathematics',date:'Dec 7',status:'Present'}],
  homework:[{id:1,title:'Quadratic equations · Practice set 4',subject:'Mathematics',due:'Tomorrow',status:'In progress',student:'Ananya Sharma'}],
  tests:[{id:1,title:'Algebra fundamentals',subject:'Mathematics',score:'18/20',date:'Dec 5',student:'Ananya Sharma'}],
  requests:[{id:1,parent:'Priya Mehta',student:'Rohan Mehta',subject:'Physics',date:'Dec 10, 5:00 PM',status:'Pending'}],
  notifications:[{id:1,title:'New demo request',body:'Priya Mehta requested a Physics demo class.',time:'10 min ago'}],
}

export function getData(){
  try { const saved=JSON.parse(localStorage.getItem('campustutor:data')); if(saved) return {...structuredClone(seed),...saved} } catch {}
  localStorage.setItem('campustutor:data',JSON.stringify(seed)); return structuredClone(seed)
}
export function saveData(data){localStorage.setItem('campustutor:data',JSON.stringify(data));window.dispatchEvent(new Event('campustutor:update'))}
