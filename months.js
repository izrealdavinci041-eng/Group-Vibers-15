function getMonthName(MonthNumber) {
    if (MonthNumber === 1) {
        return "January";
    } else if (MonthNumber === 2) {
        return "February";
    } else if (MonthNumber === 3) {
        return "March";
    } else if (MonthNumber === 4) {
        return "April";
    } else if (MonthNumber === 5) {
        return "May";
    } else if (MonthNumber === 6) {
        return "June";
    } else if (MonthNumber === 7) {
        return "July";
    } else if (MonthNumber === 8) {
        return "August";
    } else if (MonthNumber === 9) {
        return "September";
    } else if (MonthNumber === 10) {
        return "October";
    } else if (MonthNumber === 11) {
        return "November";
    } else if (MonthNumber === 12) {
        return "December";
    } else {
        return "Invalid Month number";
    }           
}
module.exports = getMonthName;