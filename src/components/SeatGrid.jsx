import React from 'react';
const kursiDipesan = ['C7','B3','F7']

const SeatGrid = ({ selectedSeats, setSelectedSeats }) => {
    const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];
    const cols = Array.from({ length: 14 }, (_, i) => i + 1);

    const handleSeatClick = (row, col) => {
        const seatCode = `${row}${col}`;
        const newSeats = selectedSeats.includes(seatCode)
            ? selectedSeats.filter((seat) => seat !== seatCode)
            : [...selectedSeats, seatCode];
        
        // Call the parent function with the new seats array
        setSelectedSeats(newSeats);
    };

    return (
        <div className="flex flex-col gap-2 p-4 rounded">
            {rows.map((row) => (
                <div key={row} className="flex gap-[1vw] items-center">
                    <span className="text-xs md:text-[1vw] w-[80%]">{row}</span>
                    {cols.map((col, colIndex) => {
                        const seatCode = `${row}${col}`;
                        const isSelected = selectedSeats.includes(seatCode);
                        const dipesan = kursiDipesan.includes(seatCode);

                        return (
                            <React.Fragment key={seatCode}>
                                {/* Kursi */}
                                <div
                                    onClick={() => !dipesan && handleSeatClick(row, col)}
                                    className={`w-full aspect-square rounded text-[10px] flex items-center justify-center transition-colors cursor-pointer
                    ${isSelected ? 'bg-[#1D4ED8]' : dipesan ? 'bg-[#6E7191] cursor-not-allowed' : 'bg-[#D6D8E7] hover:bg-[#1D4ED8]'}`}
                                    title={`Seat ${seatCode}`}
                                >
                                </div>

                                {/* GAP */}
                                {colIndex === 6 && <div className="w-[70vw]" />}
                            </React.Fragment>
                        );
                    })}
                </div>
            ))}

            <div className="mt-4 text-sm">
            </div>
        </div>
    );
};

export default SeatGrid;