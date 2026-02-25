const squad = [
    ["Nguyen Van A", 10, "FW"],
    ["Tran Van B", 5, "MF"],
    ["Le Van C", 2, "DF"],
    ["Pham Van D", 12, "FW"],
    ["Hoang Van E", 0, "GK"],
    ["Dang Van F", 7, "MF"]
];
function main() {
    let choice;
    do {
        choice = prompt(
            "=== FOOTBALL ANALYTICS MENU ===\n" +
            "1. Xem danh sách\n" +
            "2. Tìm kiếm\n" +
            "3. Lọc theo vị trí\n" +
            "4. Tổng bàn thắng\n" +
            "5. Kiểm tra hiệu suất\n" +
            "0. Thoát\n\n" +
            "Nhập lựa chọn của bạn:"
        );
        switch (choice) {
            case "1":
                showSquad();
                break;
            case "2":
                searchPlayer();
                break;
            case "3":
                filterByPosition();
                break;
            case "4":
                totalGoals();
                break;
            case "5":
                checkPerformance();
                break;
            case "0":
                alert("Hẹn gặp lại!");
                break;
            default:
                if (choice !== null) alert("Lựa chọn không hợp lệ!");
        }
    } while (choice !== "0" && choice !== null);
}
function showSquad() {
    let output = "--- DANH SÁCH ĐỘI BÓNG ---\n";
    squad.forEach(player => {
        output += `${player[0]} (${player[2]}): ${player[1]} bàn thắng\n`;
    });
    alert(output);
}
function searchPlayer() {
    const nameToFind = prompt("Nhập tên cầu thủ cần tìm:");
    const player = squad.find(p => p[0].toLowerCase().includes(nameToFind.toLowerCase()));
    
    if (player) {
        alert(`Tìm thấy: ${player[0]} | Vị trí: ${player[2]} | Bàn thắng: ${player[1]}`);
    } else {
        alert("Không tìm thấy cầu thủ này trong danh sách!");
    }
}
function filterByPosition() {
    const pos = prompt("Nhập vị trí muốn lọc (FW/MF/DF/GK):").toUpperCase();
    const filtered = squad.filter(p => p[2] === pos);
    
    if (filtered.length > 0) {
        let result = `=> KẾT QUẢ LỌC (${pos}):\n`;
        filtered.forEach(p => result += `- ${p[0]} (${p[1]} bàn)\n`);
        alert(result);
    } else {
        alert(`Không có cầu thủ nào ở vị trí ${pos}`);
    }
}
function totalGoals() {
    const total = squad.reduce((sum, player) => sum + player[1], 0);
    alert(`=> Tổng số bàn thắng toàn đội: ${total} bàn`);
}
function checkPerformance() {
    const hasZeroGoal = squad.some(p => p[1] === 0);
    const allScored = squad.every(p => p[1] > 0);
    let report = "";
    report += hasZeroGoal ? "- Có cầu thủ chưa ghi bàn.\n" : "- Mọi cầu thủ đều đã " + "mở tài khoản" + ".\n";
    report += allScored ? "- Tất cả cầu thủ đều đã ghi bàn." : "- Chưa phải tất cả cầu thủ đều đã ghi bàn.";
    
    alert(report);
}
main();