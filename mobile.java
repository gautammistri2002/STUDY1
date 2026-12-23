 class mobile{
    String brand;
    int price;
    String color;
    
  public static void main(String[] args) {

    mobile m1 = new mobile();

    m1.brand="Samsung";
    m1.price=20000;
    m1.color="Black";

    mobile m2=new mobile();
    m2.brand="Apple";
    m2.price=80000;
    m2.color="White";

    System.out.println("Brand :"+m1.brand);
    System.out.println("Price :"+m1.price);
    System.out.println("color :"+m1.color);
    System.out.println();
    System.out.println();
    System.out.println("Brand :"+m2.brand);
    System.out.println("Price :"+m2.price);
    System.out.println("color :"+m2.color);


}
    
 }