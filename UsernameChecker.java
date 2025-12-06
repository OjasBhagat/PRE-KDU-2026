import java.util.Scanner;

public class UsernameChecker {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Enter username: ");
        String username = sc.nextLine();

        System.out.print("Confirm username: ");
        String username1 = sc.nextLine();

        System.out.println("Length 1: " + username.length());
        System.out.println("Length 2: " + username1.length());
        System.out.println("Lengths match: " + (username.length() == username1.length()));
        System.out.println("Strings match: " + username.equals(username1));

        sc.close();
    }
}
