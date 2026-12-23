class CALCU {

    int a;
    int b;

    int add(){

        return a+b;
    }

    public static void main(String[] args) {

        CALCU c1 = new CALCU();

        c1.a=15;
        c1.b=15;

        int result=c1.add();
        System.out.println("Addition is :"+result);
    }
    
}
