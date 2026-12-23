public 
class Laptop {

    
    String brand;
    int price;

    
    Laptop(String b, int p) {
        brand = b;
        price = p;
    }

    
    void displayDetails() {
        System.out.println("Brand: " + brand);
        System.out.println("Price: " + price);
        System.out.println("----------------");
    }

    public static void main(String[] args) {

    
        Laptop l1 = new Laptop("HP", 45000);
        Laptop l2 = new Laptop("ASUS", 55000);

        
        l1.displayDetails();
        l2.displayDetails();
    }
}
 
    

