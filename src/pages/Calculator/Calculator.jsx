import layout from '../../styles/layout.module.scss'
import CalculatorComponent from '../../components/Calculator/Calculator'

export default function CalculatorPage() {
  return (
    <div>
      <h1 className={layout.pageTitle}>Calculator</h1>
      <p className={layout.pageSubtitle}>Crunch numbers with style</p>
      <CalculatorComponent showHistory />
    </div>
  )
}
