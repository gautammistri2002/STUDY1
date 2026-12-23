class car {
    String brand;
    String color;
    int speed;

void stop() {
        System.out.println("Car is stopping...");
    }
   
    void display() {
        System.out.println("Brand: " + brand);
        System.out.println("Color: " + color);
        System.out.println("Speed: " + speed);
    }
     void start() {
        System.out.println("Car is starting...");
    }


    public static void main(String[] args) {
        car c1 = new car();
        c1.brand = "BMW";
        c1.color = "WHITE";
        c1.speed = 120;

       
       
        c1.stop();
        c1.display();
        c1.start();
    }
}
