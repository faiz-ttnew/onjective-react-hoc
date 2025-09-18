
interface HOCProps {
   cmp: React.ComponentType<unknown>;
}

const HOC: React.FC<HOCProps> = ({ cmp: Component }) => {
   return <>
      <h2>Wrapped Component:</h2>
      <Component /> {/* Actually renders the passed component */}
   </>
};

export default HOC