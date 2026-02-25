// import {Component} from 'react'

// // Step 1: Create an ErrorBoundary component
// class ErrorBoundary extends Component {
//   constructor(props) {
//     super(props)
//     this.state = {hasError: false, error: null, errorInfo: null}
//   }

//   static getDerivedStateFromError(error) {
//     // Update state so the next render will show the fallback UI.
//     return {hasError: true, error}
//   }

//   componentDidCatch(error, errorInfo) {
//     // You can also log the error to an error reporting service
//     console.error('ErrorBoundary caught an error:', error, errorInfo)
//     this.setState({
//       error: error,
//       errorInfo: errorInfo,
//     })
//   }

//   render() {
//     if (this.state.hasError) {
//       // You can render any custom fallback UI
//       return (
//         <div>
//           <h2>Something went wrong.</h2>
//           <details style={{whiteSpace: 'pre-wrap'}}>
//             {this.state.error && this.state.error.toString()}
//             <br />
//             {this.state.errorInfo.componentStack}
//           </details>
//         </div>
//       )
//     }

//     return this.props.children
//   }
// }
// export default ErrorBoundary
// // Step 2: Wrap your ThemeSwitcher component with the ErrorBoundary
// // function App() {
// //   return (
// //     <div className='App'>
// //       <ErrorBoundary>
// //         <ThemeSwitcher />
// //       </ErrorBoundary>
// //       {/* Other components */}
// //     </div>
// //   )
// // }

// // Ensure ThemeSwitcher is defined elsewhere, e.g.:
// // function ThemeSwitcher() {
// //   // ... component logic that might throw an error
// //   return <div>Theme Switcher UI</div>;
// // }
