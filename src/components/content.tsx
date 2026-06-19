// eslint-disable-next-line @typescript-eslint/no-empty-object-type
interface ContentProps extends React.ComponentProps<"main"> {}

export default function Content({ children, ...props }: ContentProps) {
  return (
    <main {...props} className="min-h-224.5">
      {children}
    </main>
  );
}
