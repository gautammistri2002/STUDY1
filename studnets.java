 class studnets {

    String name;
    double marks1;
    double marks2;  
    double marks3;

    double calculatetotal() {
        return marks1 + marks2 + marks3;
    }

    double calculateaverage() {
        return calculatetotal() / 3;
    }

    public static void main(String[] args) {

        studnets s1 = new studnets();

        s1.name = "Rahul";
        s1.marks1 = 85;
        s1.marks2 = 90;
        s1.marks3 = 95;

        double total = s1.calculatetotal();
        double average = s1.calculateaverage();

        System.out.println("Name: " + s1.name);
        System.out.println("Total Marks: " + total);
        System.out.println("Average Marks: " + average);
    }
 }
