# สัญลักษณ์ Wildcardsซ้อนกัน
import secrets
symbols = ['WILD4', 'WILD4', 'WILD4', 'WILD4', 'WILD4', 'WILD4']
selected = secrets.choice(symbols)
print(selected)

## คำอธิบาย
- แถวที่ 1: wildcard 1 ตัว ซ้อนกัน 4 ครั้ง
- แถวที่ 2: wildcard 2 ตัว ซ้อนกัน 4 ครั้ง
- แถวที่ 3: wildcard 3 ตัว ซ้อนกัน 4 ครั้ง
- แถวที่ 4: wildcard 4 ตัว ซ้อนกัน 4 ครั้ง
- แถวที่ 5: wildcard 5 ตัว ซ้อนกัน 4 ครั้ง
# ═══════════════════════════════════════════════════════════════
#  Way of the Qilin  —  麒麟之道
#  6 × 6 × 6 × 6 × 6 × 6 = 46,656
# ═══════════════════════════════════════════════════════════════

def qilin_power(base: int = 6, times: int = 6) -> int:
    """
    วิธีของกิเลน (Qilin Way)
    คูณเลข base เข้าด้วยกัน times ครั้ง ด้วยความสง่างาม
    """
    result = 1
    trail = []          # ร่องรอยของกิเลน

    for i in range(1, times + 1):
        result *= base
        trail.append(str(base))
        print(f"  ขั้นตอนที่ {i}: {' × '.join(trail)} = {result}")

    return result


if __name__ == "__main__":
    print("\n  ╔══════════════════════════════════════╗")
    print("  ║     Way of the Qilin  ·  麒麟之道     ║")
    print("  ╚══════════════════════════════════════╝\n")

    final = qilin_power(6, 6)

    print("\n  ──────────────────────────────────────")
    print(f"  ผลลัพธ์สุดท้าย: 6⁶ = {final:,}")
    print("  ──────────────────────────────────────")
    print("  กิเลนได้ประทับรอยไว้แล้ว\n")
