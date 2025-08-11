import sponsor from '../data/Sponsor'

const DD = new Date().getDate()
const MM = new Date().getMonth()
const YYYY = new Date().getFullYear()

const DateData = [...Array(7)].map((_,i) => {
    return DD + i + '/' + MM + '/' + YYYY
})

function TimeData() {
    return [
        '08:00 AM',
        '10:00 AM',
        '12:00 PM',
        '02:00 PM',
        '04:00 PM',
        '06:00 PM',
        '08:00 PM',
        '10:00 PM',
    ];
}

const LocationData = [
    { id: 0, loc: 'Batang', anu: sponsor.filter(i => (i.id == 1)) },
    { id: 1, loc: 'Bogor', anu: sponsor.filter(i => (i.id == 1 || i.id == 3)) },
    { id: 2, loc: 'Bandung', anu: sponsor.filter(i => (i.id == 2 || i.id == 3)) },
    { id: 3, loc: 'Jogja', anu: sponsor},
    { id: 4, loc: 'Bontang', anu: sponsor.filter(i => (i.id == 1 || i.id == 2)) },
];


export { DateData, TimeData, LocationData };