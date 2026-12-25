import pygame
import time

# --- Configuration ---
BOARD_SIZE = 8
SQUARE_SIZE = 80
SCREEN_SIZE = BOARD_SIZE * SQUARE_SIZE
DELAY = 0.05  # Speed of animation

# --- Colors ---
WHITE = (255, 255, 255)
BLACK = (0, 0, 0)
BROWN = (139, 69, 19)      # Dark squares
BEIGE = (245, 245, 220)    # Light squares
GREEN = (0, 255, 0)        # Safe Queen
RED = (255, 0, 0)          # Conflict / Under Attack
CYAN = (0, 255, 255)       # Testing this spot
BLUE = (0, 0, 255)         # Backtracking indicator

# --- Pygame Setup ---
pygame.init()
screen = pygame.display.set_mode((SCREEN_SIZE, SCREEN_SIZE))
pygame.display.set_caption("8-Queens Backtracking Visualization")
font = pygame.font.SysFont('Arial', 40, bold=True)

# Board State: board[col] = row (The row index where the queen is placed in that col)
# Initialize with -1 (no queen placed)
queens = [-1] * BOARD_SIZE 

def draw_board(current_col=None, current_row=None, valid=True):
    """Draws the chessboard and the queens."""
    for row in range(BOARD_SIZE):
        for col in range(BOARD_SIZE):
            # Chessboard Pattern
            color = BEIGE if (row + col) % 2 == 0 else BROWN
            rect = (col * SQUARE_SIZE, row * SQUARE_SIZE, SQUARE_SIZE, SQUARE_SIZE)
            pygame.draw.rect(screen, color, rect)

            # Draw Existing Queens (Previous columns)
            if col < current_col if current_col is not None else BOARD_SIZE:
                q_row = queens[col]
                if q_row != -1:
                    center = (col * SQUARE_SIZE + SQUARE_SIZE // 2, q_row * SQUARE_SIZE + SQUARE_SIZE // 2)
                    pygame.draw.circle(screen, GREEN, center, 30)
                    pygame.draw.circle(screen, BLACK, center, 30, 3) # Outline

    # Draw the Queen currently being tested (if any)
    if current_col is not None and current_row is not None:
        center = (current_col * SQUARE_SIZE + SQUARE_SIZE // 2, current_row * SQUARE_SIZE + SQUARE_SIZE // 2)
        color = CYAN if valid else RED
        pygame.draw.circle(screen, color, center, 25)

    pygame.display.update()
    pygame.event.pump()

def is_safe(row, col):
    """Checks if placing a queen at (row, col) is safe against queens to the left."""
    for prev_col in range(col):
        prev_row = queens[prev_col]
        
        # 1. Check Row (Same horizontal line)
        if prev_row == row:
            return False
        
        # 2. Check Diagonals
        # The absolute difference in rows equals the absolute difference in columns
        if abs(prev_row - row) == abs(prev_col - col):
            return False
            
    return True

def solve_n_queens(col):
    # 1. Base Case: If all queens are placed (col 8 reached), we are done!
    if col >= BOARD_SIZE:
        return True

    # 2. Try all 8 rows in this current column
    for row in range(BOARD_SIZE):
        
        # VISUAL: Show we are "Thinking" about this square (Cyan)
        draw_board(col, row, valid=True)
        time.sleep(DELAY)

        # 3. Check Constraints
        if is_safe(row, col):
            # Valid spot! Place the queen
            queens[col] = row
            
            # Recurse: Go to the next column
            if solve_n_queens(col + 1):
                return True
            
            # --- BACKTRACKING ---
            # If we return here, it means the future path failed.
            # We must remove this queen and try the next row.
            
            # VISUAL: Show the queen disappearing (Blue/Red flash)
            queens[col] = -1 # Remove logic
            draw_board(col, row, valid=False) # Visual fail
            time.sleep(DELAY)
        
        else:
            # VISUAL: Show RED flash (Invalid spot)
            draw_board(col, row, valid=False)
            time.sleep(DELAY/2)

    return False

def main():
    running = True
    solved = False
    
    draw_board() # Initial Draw

    while running:
        for event in pygame.event.get():
            if event.type == pygame.QUIT:
                running = False
            
            if event.type == pygame.KEYDOWN:
                if event.key == pygame.K_SPACE and not solved:
                    if solve_n_queens(0):
                        print("Solution Found!")
                        # Final draw to show all Green
                        draw_board() 
                    else:
                        print("No Solution.")
                    solved = True

    pygame.quit()

if __name__ == "__main__":
    main()