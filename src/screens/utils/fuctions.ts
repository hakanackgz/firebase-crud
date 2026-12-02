const getLastSeen=(timestamp)=>{
    if (!timestamp) return "";
    const date=timestamp.toDate
    ? timestamp.toDate()
    :new Date(timestamp.__seconds*1000);

    const now=new Date()
    const diff=now-date
    const minutes=Math.floor(diff/60000)
    const hours=Math.floor(diff/3600000)
    const days=Math.floor(diff/86400000)

    if(minutes<1) return "Online"
    if(minutes<60) return `${minutes} dk önce`;
    if(hours<24) return `${hours} saat önce`;

    if(days===1){
        return `Dün ${date.toLocaleTimeString("tr-TR",{
            hour:"2-digit",
            minute:"2-digit"
        })}`;
    }

    return date.toLocaleDateString("tr-TR")
}

export {getLastSeen}