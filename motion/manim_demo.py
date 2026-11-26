from manim import *

class Demo(Scene):
    def construct(self):
        title = Text("Hello Motion", font_size=72)
        circle = Circle(color=BLUE).shift(DOWN * 1.5)
        self.play(Write(title))
        self.play(title.animate.shift(UP), Create(circle))
        self.play(circle.animate.set_fill(BLUE, opacity=0.6).scale(1.5))
        self.wait(0.5)
