num = 65
arrs = []
sum_arr= []

temp = 0
def arr_of_digits(num):
    while num >0:
        temp = num%10
        arrs.append(temp)
        num = num/10
        num = int(num)
    return arrs

   

def sum_of_digits(arrs):
    leng = len(arrs)
    for i in range(leng): 
        num += arrs[i]*arrs[i]
        i = i+1
    return(num)

if num == 1:
    return True
else:
    arrs = arr_of_digits(num)
    num = sum_of_digits(arrs)



