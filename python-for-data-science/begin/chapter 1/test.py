
'''
By: uk 
date: dec 22 2026
Description:
This is to teach student basic python

'''
############ Escape squence
print('I\'m ukesh',"adsadasdas",sep=".",end="", )

############ print 

print('Test')

############# variables

# first_name = "Ram"
# last_name = "Sitaas"

# print(first_name,last_name)


############### PEP for variables

# Non-Pythonic (clunky / error-prone)
MAX=100
a = 5
b = 9
temp = a
a = b
b = temp
single = 42,              


# Beginner: Clean PEP 8 naming and spacing
MAX_SCORE = 100
first_score = 5
second_score = 9

# Mid: Multiple assignment unpacking & parenthesized single-element tuple
first_score, second_score = 5, 9
first_score, second_score = second_score, first_score
single_item = (42,)

# Senior: Explicit annotations for static checks + internal convention
MAX_SCORE: int = 100
_default_weight: float = 1.0


################# Expression


# Beginner: Parenthesized multiline expression (no backslashes)
total = (
    100
    + 20
    + 5
)

# Mid: Chained comparison & short, readable conditional expression
score = 82
is_valid = 0 <= score <= 100
parity = "even" if score % 2 == 0 else "odd"





