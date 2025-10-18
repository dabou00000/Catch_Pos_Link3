// اختبار عرض الأرقام بالإنجليزية
function getCurrentLebanonDateTime() {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth() + 1;
    const day = now.getDate();
    
    let isDST = false;
    const marchLastSunday = new Date(year, 2, 31);
    marchLastSunday.setDate(31 - ((marchLastSunday.getDay() + 1) % 7));
    const octoberLastSunday = new Date(year, 9, 31);
    octoberLastSunday.setDate(31 - ((octoberLastSunday.getDay() + 1) % 7));
    const currentDate = new Date(year, month - 1, day);
    
    if (currentDate >= marchLastSunday && currentDate < octoberLastSunday) {
        isDST = true;
    }
    
    const lebanonOffset = isDST ? 3 * 60 : 2 * 60;
    const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
    const lebanonTime = new Date(utc + (lebanonOffset * 60000));
    
    return lebanonTime;
}

function formatDateTime(dateString, paymentMethod = null) {
    if (!dateString) return '';
    
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString;
    
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();
    
    let isDST = false;
    const marchLastSunday = new Date(year, 2, 31);
    marchLastSunday.setDate(31 - ((marchLastSunday.getDay() + 1) % 7));
    const octoberLastSunday = new Date(year, 9, 31);
    octoberLastSunday.setDate(31 - ((octoberLastSunday.getDay() + 1) % 7));
    const currentDate = new Date(year, month - 1, day);
    
    if (currentDate >= marchLastSunday && currentDate < octoberLastSunday) {
        isDST = true;
    }
    
    const lebanonOffset = isDST ? 3 * 60 : 2 * 60;
    const utc = date.getTime() + (date.getTimezoneOffset() * 60000);
    const lebanonTime = new Date(utc + (lebanonOffset * 60000));
    
    const isEn = false; // العربية
    const showTime = paymentMethod === 'cash' || paymentMethod === 'نقدي';
    
    if (showTime) {
        const dateStr = lebanonTime.toLocaleDateString('en-CA');
        const timeStr = lebanonTime.toLocaleTimeString('en-US', { 
            hour12: false, 
            hour: '2-digit', 
            minute: '2-digit', 
            second: '2-digit' 
        });
        return `${dateStr}، ${timeStr}`;
    } else {
        return lebanonTime.toLocaleDateString('en-CA');
    }
}

// اختبار
const currentTime = getCurrentLebanonDateTime();
const timestamp = currentTime.toISOString();

console.log('=== اختبار الأرقام الإنجليزية ===');
console.log('الوقت الحالي:', currentTime.toLocaleString('ar-SA'));
console.log('عرض التاريخ والوقت:', formatDateTime(timestamp, 'cash'));
console.log('عرض التاريخ فقط:', formatDateTime(timestamp, 'credit'));

console.log('\n✅ الآن الأرقام ستظهر بالإنجليزية (0-9) بدلاً من العربية (٠-٩)');

