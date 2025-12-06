import java.io.File;
import java.io.FileNotFoundException;
import java.util.*;

public class PopularMerchandise {
    public static void main(String[] args) {
        String fileName = "items.csv";
        Map<String, Integer> map = new HashMap<>();

        try (Scanner sc = new Scanner(new File(fileName))) {
            while (sc.hasNextLine()) {
                String[] items = sc.nextLine().split(",");
                for (String s : items) {
                    String item = s.trim();
                    if (!item.isEmpty()) {
                        map.put(item, map.getOrDefault(item, 0) + 1);
                    }
                }
            }
        } catch (FileNotFoundException e) {
            System.out.println("File not found: " + fileName);
            return;
        }

        List<Map.Entry<String, Integer>> list = new ArrayList<>(map.entrySet());
        list.sort((a, b) -> b.getValue() - a.getValue());

        System.out.println("Top 3 Merchandise Items:");
        for (int i = 0; i < Math.min(3, list.size()); i++) {
            System.out.println((i + 1) + ". " + list.get(i).getKey() + " = " + list.get(i).getValue());
        }
    }
}
