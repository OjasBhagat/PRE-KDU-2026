import java.util.*;

public class TicketCategory {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        List<String> list = new ArrayList<>();
        Set<String> set = new HashSet<>();
        Map<String, Integer> map = new HashMap<>();

        System.out.println("Enter 10 ticket categories:");
        for (int i = 1; i <= 10; i++) {
            String t = sc.nextLine().trim();
            list.add(t);
            set.add(t);
            map.put(t, map.getOrDefault(t, 0) + 1);
        }

        System.out.println("ArrayList: " + list);
        System.out.println("HashSet: " + set);
        System.out.println("HashMap: " + map);

        sc.close();
    }
}
