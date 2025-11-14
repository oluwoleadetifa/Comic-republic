import Button from "./Button"
export default {
  title: "Button",
  component: Button,
};

const Template = args => <Button {...args} />

export const Primary = Template.bind({})

Primary.args = {
  name: 'Primary',
  icon: 'x',
  logoinfront: true,
  size: 'medium',
  className: ''
}

export const Outline = () => <Button variant="outline">Outline</Button>