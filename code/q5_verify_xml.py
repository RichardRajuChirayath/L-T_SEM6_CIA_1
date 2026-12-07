import xml.etree.ElementTree as ET
from pathlib import Path

xml_path = Path(__file__).parent / "q5_student.xml"
tree = ET.parse(xml_path)
root = tree.getroot()

print("XML Status: Well-Formed XML Document")
print(f"Root Element: <{root.tag}>")
for child in root:
    print(f"  <{child.tag}>: {child.text}")
