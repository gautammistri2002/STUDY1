
class Employee {


    String name;
    int salary;

    
    Employee() {
        name = "Amit";
        salary = 25000;
    }


    public static void main(String[] args) {

        
        Employee e1 = new Employee();

        
        System.out.println("Employee Name: " + e1.name);
        System.out.println("Employee Salary: " + e1.salary);
    }
}
